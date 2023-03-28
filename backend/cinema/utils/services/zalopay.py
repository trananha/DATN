import json
from time import time
from datetime import datetime
import urllib.parse, urllib.request, random
from flask import Flask, request, json
import hmac, hashlib


app = Flask(__name__)

config = {
    "app_id": 2554,
    "key1": "sdngKKJmqEMzvh5QQcdD2A9XBSKUNaYn",
    "key2": "trMrHtvjo6myautxDUiAcYsVtaeQ8nhf",
}

def zalopay_create_order(total, phone_number, code):
    config['endpoint'] = "https://sb-openapi.zalopay.vn/v2/create"
    transID = random.randrange(1000000)
    app_trans_id = "{:%y%m%d}_{}".format(datetime.today(), transID)

    order = {
        "app_id": config["app_id"],
        "app_trans_id": app_trans_id, # mã giao dich có định dạng yyMMdd_xxxx
        "app_user": phone_number,
        "app_time": int(round(time() * 1000)), # miliseconds
        "embed_data": json.dumps({}),
        "item": json.dumps([{}]),
        "amount": total,
        "description": "BKU Cinema - Thanh toán đơn hàng #{}".format(transID),
        "bank_code": code
    }

    # app_id|app_trans_id|app_user|amount|apptime|embed_data|item
    data = "{}|{}|{}|{}|{}|{}|{}".format(
        order["app_id"],
        order["app_trans_id"],
        order["app_user"], 
        order["amount"],
        order["app_time"],
        order["embed_data"],
        order["item"]
    )

    order["mac"] = hmac.new(
        config['key1'].encode(),
        data.encode(),
        hashlib.sha256
    ).hexdigest()

    response = urllib.request.urlopen(
        url=config["endpoint"],
        data=urllib.parse.urlencode(order).encode()
    )

    result = json.loads(response.read())

    data = {}
    for item in result.items():
        data[item[0]] = item[1]
        data['app_trans_id'] = app_trans_id

    return data


def get_banks_support():
    config['endpoint'] = "https://sbgateway.zalopay.vn/api/getlistmerchantbanks"

    reqtime = int(round(time() * 1000))  # miliseconds
    data = "{}|{}".format(config["app_id"], reqtime)  # app_id|reqtime

    params = {
        "app_id": config["app_id"],
        "reqtime": reqtime,
        "mac": hmac.new(
            config['key1'].encode(),
            data.encode(),
            hashlib.sha256
        ).hexdigest()
    }

    response = urllib.request.urlopen(
        url=config["endpoint"],
        data=urllib.parse.urlencode(params).encode()
    )
    result = json.loads(response.read())

    print("returncode: {}".format(result["returncode"]))
    print("returnmessage: {}".format(result["returnmessage"]))

    for pmcid, banklist in result["banks"].items():
        for bank in banklist:
            print("{}. {}".format(pmcid, bank))

    return result

@app.route('/redirect-from-zalopay', methods=['GET'])
def redirect():
    data = request.args
    checksumData = "{}|{}|{}|{}|{}|{}|{}".format(
        data.get('app_id'),
        data.get('apptransid'),
        data.get('pmcid'),
        data.get('bankcode'),
        data.get('amount'),
        data.get('discountamount'),
        data.get('status')
    )
    checksum = hmac.new(
        config['key2'].encode(),
        checksumData,
        hashlib.sha256
    ).hexdigest()

    if checksum != data.get('checksum'):
        return "Bad Request", 400
    else:
        # kiểm tra xem đã nhận được callback hay chưa, nếu chưa thì tiến hành gọi API truy vấn trạng thái thanh toán của đơn hàng để lấy kết quả cuối cùng
        return "Ok", 200


def callback(app_trans_id):
    params = {
        "app_id": config["app_id"],
        "app_trans_id": app_trans_id,
    }

    data = "{}|{}|{}".format(config["app_id"], params["app_trans_id"], config["key1"]) # app_id|app_trans_id|key1
    params["mac"] = hmac.new(config['key1'].encode(), data.encode(), hashlib.sha256).hexdigest()

    response = urllib.request.urlopen(url=config["endpoint"], data=urllib.parse.urlencode(params).encode())
    result = json.loads(response.read())

    for k, v in result.items():
        print("{}: {}".format(k, v))


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8001)
