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
    "endpoint": "https://sbgateway.zalopay.vn/api/getlistmerchantbanks"
}

def zalopay_create_order(total, phone_number):
    transID = random.randrange(1000000)
    print(random.randrange(1000000))

    order = {
        "app_id": config["app_id"],
        "app_trans_id": "{:%y%m%d}_{}".format(datetime.today(), transID), # mã giao dich có định dạng yyMMdd_xxxx
        "app_user": phone_number,
        "app_time": int(round(time() * 1000)), # miliseconds
        "embed_data": json.dumps({}),
        "item": json.dumps([{}]),
        "amount": total,
        "description": "BKU Cinema - Thanh toán đơn hàng #{}".format(transID),
        "bank_code": "zalopayapp"
    }

    print(order)
    print('&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&')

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

    for k, v in result.items():
        print("{}: {}".format(k, v))

def get_banks_support():
    reqtime = int(round(time() * 1000))  # miliseconds
    data = "{}|{}".format(config["app_id"], reqtime)  # app_id|reqtime

    params = {
        "app_id": config["app_id"],
        "reqtime": reqtime,
        "mac": hmac.new(config['key1'].encode(), data.encode(), hashlib.sha256).hexdigest()
    }

    response = urllib.request.urlopen(
        url=config["endpoint"], data=urllib.parse.urlencode(params).encode())
    result = json.loads(response.read())

    print("returncode: {}".format(result["returncode"]))
    print("returnmessage: {}".format(result["returnmessage"]))

    for pmcid, banklist in result["banks"].items():
        for bank in banklist:
            print("{}. {}".format(pmcid, bank))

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
    checksum = hmac.new(config['key2'].encode(), checksumData, hashlib.sha256).hexdigest()

    if checksum != data.get('checksum'):
        return "Bad Request", 400
    else:
        # kiểm tra xem đã nhận được callback hay chưa, nếu chưa thì tiến hành gọi API truy vấn trạng thái thanh toán của đơn hàng để lấy kết quả cuối cùng
        return "Ok", 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8001)
